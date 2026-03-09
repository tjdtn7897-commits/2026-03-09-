const { pool } = require("../DAO");
const boardSql = require("../sql/boards.js");

// 게시글 전체조회
const selectAllBoard = async () => {
  let conn = null;
  try {
    conn = await pool.getConnection();
    let [rows, fields] = await conn.query(boardSql.selectAllBoard);
    return rows;
  } catch (err) {
    console.log(err);
  } finally {
    if (conn) conn.release();
  }
};
// 게시글 단건조회
const selectInfoByNo = async (no) => {
  let conn = null;
  try {
    conn = await pool.getConnection();
    let [result] = await conn.query(boardSql.selectInfoByNo, no);
    let info = result[0];
    return info;
  } catch (err) {
    console.log(err);
  } finally {
    if (conn) conn.release();
  }
};
// 게시글 등록
const insertBoard = async (boardInfo) => {
  let conn = null;
  try {
    conn = await pool.getConnection();
    let [result] = await conn.query(boardSql.insertBoard, boardInfo);
    return result;
  } catch (err) {
    console.log(err);
  } finally {
    if (conn) conn.release();
  }
};
// 게시글 수정
const updateBoard = async (boardNo, updateDta) => {
  let conn = null;
  try {
    conn = await pool.getConnection();
    let [result] = await conn.query(boardSql.updateBoard, [updateDta, boardNo]);
    conn.commit();
    return result;
  } catch (err) {
    console.log(err);
    conn.rollback();
  } finally {
    if (conn) conn.release();
  }
};

module.exports = {
  selectAllBoard,
  selectInfoByNo,
  insertBoard,
  updateBoard,
};
