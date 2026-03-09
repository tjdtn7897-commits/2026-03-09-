<script setup>
import { useRoute } from "vue-router";
const route = useRoute();

let selectNo = route.query.selected;

import { ref, onBeforeMount } from "vue";
const board = ref({});
import { dateFormat } from "@/utils/dateUtils";

const findByNo = async (no) => {
  let info = await fetch(`/api/boards/${no}`)
    .then((res) => res.json())
    .catch((err) => console.log(err));
  board.value = info;
  board.value.created_dt = dateFormat(info.created_dt);
};

const updateBoardInfo = async () => {
  let data = {
    no: board.value.no,
    title: board.value.title,
    writer: board.value.writer,
    content: board.value.content,
    created_dt: board.value.created_dt,
  };
  let result = await fetch(`/api/boards/${board.value.no}`, {
    method: "PUT",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((res) => res.json())
    .catch((err) => console.log(err));

  if (result.status) {
    alert(`정상적으로 수정되었습니다`);
  } else {
    alert("수정되지 않았습니다.\n내용을 확인해주세요");
  }
};

onBeforeMount(() => {
  findByNo(selectNo);
});
</script>
<template>
  <div class="container text-center"></div>
  <div class="row">
    <div class="col-4">No.</div>
    <div class="col-8">{{ board.no }}</div>
  </div>
  <div class="row">
    <div class="col-4">제목</div>
    <div class="col-8"><input type="text" v-model="info.title" /></div>
  </div>
  <div class="row">
    <div class="col-4">작성자</div>
    <div class="col-8"><input type="text" v-model="info.writer" /></div>
  </div>
  <div class="row">
    <div class="col-4">내용</div>
    <div class="col-8"><input type="text" v-model="info.content" /></div>
  </div>
  <div class="row">
    <div class="col-4">작성일자</div>
    <div class="col-8"><input type="date" v-model="info.created_dt" /></div>
  </div>
  <div>
    <button class="btn btn-light" @click="updateBoardInfo()">수정</button>
  </div>
</template>
