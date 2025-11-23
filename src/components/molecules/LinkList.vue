<template>
<div>
<ul>
<li v-for="(item, i) in items" :key="i">
<Link :href="item.href">
{{ item.label }}
</Link>
</li>
</ul>
</div>
</template>


<script>
import Link from "../atoms/Link.vue";


export default {
name: "LinkList",
components: { Link },
props: {
items: Array,
},
};
</script>


<style scoped>
ul {
list-style: none;
margin: 0;
padding: 0;
}


li {
margin-bottom: 6px;
}
</style>