// 게시글 전체조회
const selectAllBoard = `
SELECT no
      ,title
      ,writer
      ,content
      ,created_dt
      ,updated_dt
FROM board_tbl
ORDER BY no;
`;
// 게시글 단건조회
const selectInfoByNo = `
SELECT no
      ,title
      ,writer
      ,content
      ,created_dt
      ,updated_dt
FROM board_tbl
WHERE no = ?;
`;
// 게시글 등록
const insertBoard = `
INSERT INTO board_tbl (no, title, writer, content, created_dt, updated_dt)
VALUES(?,?,?,?,?,?)
`;
// 게시글 수정
const updateBoard = `
UPDATE board_tbl
SET ?
WHERE no = ?
`;

module.exports = {
  selectAllBoard,
  selectInfoByNo,
  insertBoard,
  updateBoard,
};
