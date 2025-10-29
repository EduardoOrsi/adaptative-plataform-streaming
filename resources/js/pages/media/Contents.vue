<script setup lang="ts">
import { Content } from '@/types';
import { usePage } from '@inertiajs/vue3';

const props = defineProps<{
    contents: Content[]
}>();

const page = usePage();
const user = page.props.auth.user;
</script>

<template>
    <p>username: {{ user.name }}</p>
    <p>email: {{ user.email }}</p>

    <div v-for="content in contents">
        <p>{{ content.code }}</p>
    </div>


</template>
