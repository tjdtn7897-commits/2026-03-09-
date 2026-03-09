const express = require("express");
const router = express.Router();

const boardSevice = require("../services/board_services.js");

// 전체조회
router.get("/boards", async (req, res) => {
  let result = await boardSevice.findAll();
  res.send(result);
});
// 단건조회
router.get(`/boards/:no`, async (req, res) => {
  let target = req.params.no;
  let result = await boardSevice.findInfoByNo(target);
  res.send(result);
});
// 등록
router.post(`/boards`, async (req, res) => {
  let target = req.body;
  let result = await boardSevice.createInfo(target);
  res.send(result);
});
// 수정
router.put(`/board/:no`, async (req, res) => {
  let boardNo = req.params.no;
  let target = req.body;
  let result = await boardSevice.modifyInfo(boardNo, target);
  res.send(result);
});

module.exports = router;
