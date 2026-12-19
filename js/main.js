// ===== 必要な動きだけを書いたファイル =====
(function () {
  "use strict";

  // 1. スマホのメニューを開け閉めする
  var menuButton = document.getElementById("menu-button");
  var nav = document.getElementById("global-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    // メニューの項目を押したら閉じる
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });

    // Escキーでも閉じる
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
      }
    });
  }

  // 2. お問い合わせフォーム：入力内容を、メールソフトの新規メールに入れて開く
  var form = document.getElementById("contact-form");
  var message = document.getElementById("form-message");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var to = form.getAttribute("data-mail-to");
      var name = form.elements["name"].value.trim();
      var replyMail = form.elements["email"].value.trim();
      var body = form.elements["body"].value.trim();

      if (!name || !body) {
        message.textContent = "お名前とお問い合わせ内容を入力してください。";
        return;
      }

      var text = "お名前：" + name + "\n" + "ご連絡先：" + replyMail + "\n\n" + body;
      var url =
        "mailto:" + to +
        "?subject=" + encodeURIComponent("【ホームページからのお問い合わせ】" + name + "様") +
        "&body=" + encodeURIComponent(text);

      message.textContent = "メールソフトを開いています。開かないときは、下のメールアドレスへ直接ご連絡ください。";
      window.location.href = url;
    });
  }
})();
