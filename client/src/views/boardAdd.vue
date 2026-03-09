<!-- views/boardAdd.vue -->
<script setup>
import { reactive, ref } from "vue";
const info = reactive({
  no: "",
  title: "",
  writer: "",
  content: "",
  created_dt: null,
});
const isPrinted = ref(false);

import { useRouter } from "vue-router";
const router = useRouter();

const addUserInfo = async () => {
  let data = {
    no: info.no,
    title: info.title,
    writer: info.writer,
    content: info.content,
    created_dt: info.created_dt,
  };
  let result = await fetch(`/api/boards`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((res) => res.json())
    .catch((err) => console.log(err));

  if (result.status == "success") {
    router.push({ name: "boardInfo", params: { no: result.no } });
  } else {
    isPrinted.value = true;
  }
};
</script>
<template>
  <div class="container text-center">
    <div>
      <p v-show="isPrinted" class="alert alert-warning">
        등록되지 않았습니다<br />내용을 확인해주세요
      </p>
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
      <button class="btn btn-light" v-on:click="addUserInfo">저장</button>
    </div>
  </div>
</template>
