export default {
  fetch() {
    return new Response("test worker");
  },
} satisfies ExportedHandler;
