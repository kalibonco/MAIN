const TARGET = "https://web.facebook.com/kali.bonco";

export default {
  async fetch(request) {
    return Response.redirect(TARGET, 302);
  },
};
