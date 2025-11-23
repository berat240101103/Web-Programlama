<template>
<a
:href="href"
class="footer-link"
:target="newTab ? '_blank' : '_self'"
rel="noopener noreferrer"
>
<slot />
</a>
</template>


<script>
export default {
name: "LinkAtom",
props: {
href: {
type: String,
required: true,
},
newTab: {
type: Boolean,
default: false,
},
},
};
</script>
