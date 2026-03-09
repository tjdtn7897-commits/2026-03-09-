const boardMapper = require("../database/mappers/board_mapper.js");

// 게시글 전체조회
const findAll = async () => {
  let list = await boardMapper.selectAllBoard();
  return list;
};
// 게시글 단건조회
const findInfoByNo = async (boardNo) => {
  let info = await boardMapper.selectInfoByNo(boardNo);
  return info;
};
// 게시글 등록
const createInfo = async (boardObj) => {
  const { no, title, writer, content, created_dt, updated_dt } = boardObj;
  let insertData = [no, title, writer, content, created_dt, updated_dt];
  let result = await boardMapper.insertBoard(insertData);
  let retObj = {
    status: result.insertId > 0 ? "success" : "fail",
    board_no: result.unsertId,
  };
  return retObj;
};
// 게시글 수정
const modifyInfo = async (no, boardInfo) => {
  let result = await boardMapper.updateBoard(no, boardInfo);

  let resObj = {
    status: result.changedRows > 0 || result.affectedRows > 0,
    target: {
      board_no: no,
      ...boardInfo,
    },
  };
  return resObj;
};

module.exports = {
  findAll,
  findInfoByNo,
  createInfo,
  modifyInfo,
};
