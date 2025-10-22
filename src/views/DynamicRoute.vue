<template>
    <div>Dynamic Page</div>
    <div v-for="blog in allblogs" :key="blog.blog_id" class="text-center shadow w-1/4 my-3 mx-auto p-5">
        <h1 class="text-center text-red-500 text-md">{{blog.title}}</h1>
        <p>{{blog.blog_content.slice(0, 70)}}.....</p>
        <router-link to="">Read More</router-link>
    </div>
</template>

<script>


export default {
    data(){
        return{
            allblogs:
            [
                {blog_id:1,title:'Housing',blog_content:'Housing Lorem ilsnn rks Lorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rks'},
                {blog_id:1,title:'Media',blog_content:' Medai Lorem ilsnn rks Lorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rks Lorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rks'},
                {blog_id:1,title:'Eduation',blog_content:'Education Lorem ilsnn rks Lorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rks'},
                {blog_id:1,title:'Oil and Gas',blog_content:' Oil and Gas Lorem ilsnn rks Lorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rksLorem ilsnn rks'},

            ]
        }
    }
}
</script>
