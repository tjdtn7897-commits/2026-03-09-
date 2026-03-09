<!-- views/boardList.vue -->
<script setup>
import { ref, onBeforeMount, computed } from "vue";
const boards = ref([]);

const findAllList = async () => {
  let list = await fetch(`/api/boards`)
    .then((res) => res.json())
    .catch((err) => console.log(err));

  boards.value = list;
};

import { dateFormat } from "@/utils/dateUtils.js";

import { useRouter } from "vue-router";
const router = useRouter();

const goToDetail = (boardNo) => {
  router.push({ name: "boardInfo", params: { no: boardNo } });
};

onBeforeMount(() => {
  findAllList();
});
</script>
<template>
  <div class="container">
    <table class="table txet-center">
      <thead>
        <tr>
          <th>no.</th>
          <th>제목</th>
          <th>작성자</th>
          <th>작성일자</th>
          <!--yyyy-MM-dd-->
          <th>댓글 수</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="info in boards" v-on:click="goToDetail(info.no)">
          <td>{{ info.no }}</td>
          <td>{{ info.title }}</td>
          <td>{{ info.writer }}</td>
          <td>{{ dateFormat(info.created_dt) }}</td>
          <td>1</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
