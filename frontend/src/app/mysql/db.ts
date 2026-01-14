import { NextResponse } from "next/server";
import * as mysql from "promise-mysql";

const dbsetting = {
  host: "localhost",
  port: 3000,
  database: "mimikopi",
  user: "'monda'@'localhost'",
  password: "D1e3s7c0a0r_",
};

export async function Dbquery(sql: string) {
  const connection = await mysql.createConnection({
    host: dbsetting.host,
    port: dbsetting.port,
    database: dbsetting.database,
    user: dbsetting.user,
    password: dbsetting.password,
  });
  const result = await connection.query(sql);
  connection.end();
  return result;
}
