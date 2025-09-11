const dotenv = require("dotenv").config();

const express = require("express");
const { Pool } = require("pg");

const cors = require("cors");
const { channel } = require("diagnostics_channel");


const brain = express();

brain.use(cors());
brain.use(express.json());

const {PGHOST, PGDATABASE, PGUSER, PGPASSWORD, PGSSLMODE, PGCHANNELBINDING} = process.env;

const pool = new Pool({
  host: PGHOST,
  database: PGDATABASE,
  user: PGUSER,
  password: PGPASSWORD,  
  port: 5432,
  ssl : {
    require: true,
    rejectUnauthorized: false
  },
  channelBinding: process.env.PGCHANNELBINDING || "require",
  

});

brain.get("/", async (req, res) => {
  const client = await pool.connect();

  try {   
    const result = await client.query("SELEXT * FROM user_login");
    res.json(result.rows);  
  } catch (errors) {
    console.log(errors);
  } finally {
    client.release();
  }



} );


const PORT = process.env.PORT || 3001;


brain.listen(PORT, () => console.log(`Brain.exe server running on port ${PORT}`));
