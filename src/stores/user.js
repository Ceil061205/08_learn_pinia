import { defineStore } from "pinia";

const useUser = defineStore('user', {
  state: () => ({
    name: 'Eduardo',
    age: 30,
    level: 100
  }),
})

export default useUser;