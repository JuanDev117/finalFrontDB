require("dotenv").config();

const express = require("express");
const oracledb = require("oracledb");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  next();
});

const schema = process.env.DB_SCHEMA ? `${process.env.DB_SCHEMA}.` : "";

const tables = {
  terceros: process.env.DB_TABLE_TERCEROS || "BD_TERCEROS",
  programas: process.env.DB_TABLE_PROGRAMAS || "BD_PROGRAMAS",
  pensums: process.env.DB_TABLE_PENSUMS || "BD_PENSUMS",
  asignaturas: process.env.DB_TABLE_ASIGNATURAS || "BD_ASIGNATURAS",
  detallePensums: process.env.DB_TABLE_DETALLE_PENSUMS || "BD_DETALLE_PENSUMS",
  cursos: process.env.DB_TABLE_CURSOS || "BD_CURSOS",
  tercPensums: process.env.DB_TABLE_TERC_PENSUMS || "BD_TERC_PENSUMS",
  historias: process.env.DB_TABLE_HISTORIAS || "BD_HISTORIAS",
};

const procedures = {
  actualizarTercero: process.env.DB_PROC_ACT_TERCEROS || "SP_ACT_TERCEROS",
  eliminarTercero: process.env.DB_PROC_ELI_TERCEROS || "SP_ELI_TERCEROS",
  insertarTercero: "SP_ING_TERCEROS",
  insertarTercPensum: "SP_ING_TERC_PENSUMS",
};

function assertTableName(name) {
  if (!/^[A-Z0-9_.$]+$/i.test(name)) {
    throw new Error(`Nombre de tabla invalido: ${name}`);
  }
  return name;
}

function procedureName(name) {
  return `${schema}${assertTableName(name)}`;
}

function tableName(name) {
  return `${schema}${assertTableName(name)}`;
}

async function withConnection(callback) {
  const connection = await oracledb.getConnection({
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING || process.env.DB_CONNECTION_STRING,
  });

  try {
    return await callback(connection);
  } finally {
    await connection.close();
  }
}

async function queryRows(connection, sql, binds = {}) {
  const result = await connection.execute(sql, binds, {
    outFormat: oracledb.OUT_FORMAT_OBJECT,
  });
  return result.rows;
}

function requireString(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`El campo ${field} es obligatorio.`);
  }
  return value.trim();
}

function requireNumber(value, field) {
  const numberValue = Number(value);
  if (!Number.isFinite(numberValue)) {
    throw new Error(`El campo ${field} debe ser numerico.`);
  }
  return numberValue;
}

app.get("/api/health", async (_req, res) => {
  try {
    await withConnection(async connection => {
      await connection.execute("SELECT 1 AS OK FROM DUAL");
    });
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ ok: false, error: error.message });
  }
});

app.get("/api/bootstrap", async (_req, res) => {
  try {
    Object.values(tables).forEach(assertTableName);

    const data = await withConnection(async connection => ({
      terceros: await queryRows(connection, `
        SELECT
          TERC_ID,
          TERC_TIPO_DOC,
          TERC_NRO_DOC,
          TERC_GENERO,
          TERC_NOMBRES,
          TERC_APELLIDOS,
          TERC_DIREC,
          TERC_CORREO,
          TERC_MOVIL,
          TERC_TIPO
        FROM ${tableName(tables.terceros)}
        ORDER BY TERC_ID
      `),
      programas: await queryRows(connection, `
        SELECT PROG_ID, PROG_PROGRAMA AS PROG_NOMBRE
        FROM ${tableName(tables.programas)}
        ORDER BY PROG_ID
      `),
      pensums: await queryRows(connection, `
        SELECT PENS_ID, PROG_ID, PENS_PERIODO AS PENS_CODIGO
        FROM ${tableName(tables.pensums)}
        ORDER BY PENS_ID
      `),
      asignaturas: await queryRows(connection, `
        SELECT ASIG_ID, ASIG_ASIGNATURA
        FROM ${tableName(tables.asignaturas)}
        ORDER BY ASIG_ID
      `),
      detallePensums: await queryRows(connection, `
        SELECT PENS_ID, ASIG_ID, DETAPE_NIVEL
        FROM ${tableName(tables.detallePensums)}
        ORDER BY PENS_ID, DETAPE_NIVEL, ASIG_ID
      `),
      cursos: await queryRows(connection, `
        SELECT CURS_ID, ASIG_ID, TERC_ID
        FROM ${tableName(tables.cursos)}
        ORDER BY CURS_ID
      `),
      tercPensums: await queryRows(connection, `
        SELECT TERC_ID, PENS_ID, TEPE_PERIODO AS PERIODO
        FROM ${tableName(tables.tercPensums)}
      `),
      historias: await queryRows(connection, `
        SELECT HIST_PERIODO AS PERIODO, TERC_ID, CURS_ID, HIST_NOTA
        FROM ${tableName(tables.historias)}
      `),
    }));

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/terceros/:id", async (req, res) => {
  try {
    const codigo = requireNumber(req.params.id, "TERC_ID");
    const tipoDoc = requireString(req.body.tipoDoc, "tipoDoc");
    const nroDoc = requireString(req.body.nroDoc, "nroDoc");
    const genero = requireString(req.body.genero, "genero");

    await withConnection(async connection => {
      await connection.execute(
        `BEGIN ${procedureName(procedures.actualizarTercero)}(:codigo, :tipoDoc, :nroDoc, :genero); END;`,
        { codigo, tipoDoc, nroDoc, genero }
      );
    });

    res.json({ ok: true });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
});

app.delete("/api/terceros/:id", async (req, res) => {
  try {
    const codigo = requireNumber(req.params.id, "TERC_ID");

    await withConnection(async connection => {
      await connection.execute(
        `BEGIN ${procedureName(procedures.eliminarTercero)}(:codigo); END;`,
        { codigo }
      );
    });

    res.json({ ok: true });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
});

app.post("/api/terceros", async (req, res) => {
  try {
    const tipoDoc = requireString(req.body.tipoDoc, "tipoDoc");
    const nroDoc = requireString(req.body.nroDoc, "nroDoc");
    const genero = requireString(req.body.genero, "genero");
    const nombres = requireString(req.body.nombres, "nombres");
    const apellidos = requireString(req.body.apellidos, "apellidos");
    const direc = requireString(req.body.direc, "direc");
    const correo = requireString(req.body.correo, "correo");
    const movil = requireString(req.body.movil, "movil");
    const tipo = requireString(req.body.tipo, "tipo");

    await withConnection(async connection => {
      await connection.execute(
        `BEGIN ${procedureName(procedures.insertarTercero)}(:tipoDoc, :nroDoc, :genero, :nombres, :apellidos, :direc, :correo, :movil, :tipo); END;`,
        { tipoDoc, nroDoc, genero, nombres, apellidos, direc, correo, movil, tipo }
      );
    });

    res.status(201).json({ ok: true });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
});

app.post("/api/matricula", async (req, res) => {
  try {
    const tercId = requireNumber(req.body.tercId, "tercId");
    const pensId = requireNumber(req.body.pensId, "pensId");

    await withConnection(async connection => {
      await connection.execute(
        `BEGIN ${procedureName(procedures.insertarTercPensum)}(:tercId, :pensId); END;`,
        { tercId, pensId }
      );
    });

    res.json({ ok: true });
  } catch (error) {
    res.status(400).json({ ok: false, error: error.message });
  }
});

app.listen(port, () => {
  console.log(`Servidor listo en http://localhost:${port}`);
});
