<template>
  <section class="section" aria-label="login page">
    <div class="container center">
      <a-card style="max-width: 420px; width: 100%" :bordered="true">
        <template #title>Sign in</template>
        <p style="margin-bottom: 12px">Sign in with X（即将上线）</p>
        <a-button type="primary" block disabled aria-label="Sign in with X">
          Sign in with X
        </a-button>
        <p style="margin-top: 12px; color: #666">我们正在接入 X OAuth，请稍候。</p>
      </a-card>
    </div>
  </section>
  
</template>

<script setup lang="ts">
// TODO: integrate X OAuth flow here in the future
</script>


