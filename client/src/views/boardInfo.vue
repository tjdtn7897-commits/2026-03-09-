<script setup>
import { useRoute } from "vue-router";
const route = useRoute();
const selectNo = route.params.no;

import { ref, onBeforeMount } from "vue";
const board = ref({});
const findByNo = async (boardNo) => {
  let info = await fetch(`/api/boards/${boardNo}`)
    .then((res) => res.json())
    .catch((err) => console.log(err));
  board.value = info;
};

const goToUpdateForm = (boardNo) => {
  router.push({ name: "boardUpdate", query: { selected: boardNo } });
};

onBeforeMount(() => {
  findByNo(selectNo);
});
</script>
<template>
  <div class="container text-center">
    <div class="row">
      <div class="col-4">No.</div>
      <div class="col-8">{{ board.no }}</div>
    </div>
    <div class="row">
      <div class="col-4">작성일</div>
      <div class="col-8">{{ board.created_dt }}</div>
    </div>
    <div class="row">
      <div class="col-4">이름</div>
      <div class="col-8">{{ board.writer }}</div>
    </div>
    <div class="row">
      <div class="col-4">제목</div>
      <div class="col-8">{{ board.title }}</div>
    </div>
    <div class="row">
      <div class="col-4">내용</div>
      <div class="col-8">{{ board.content }}</div>
    </div>
    <div>
      <button class="btn btn-info" @click="goToUpdateForm(board.no)">
        수정
      </button>
      <RouterLink to="/board/list" class="btn btn-light">목록</RouterLink>
      <button class="btn btn-warning">삭제</button>
    </div>
  </div>
</template>
