$(document).ready(function () {
  $(".block__button-span").on("click", function () {
    $(".block__button-span").removeClass("active");
    $(this).addClass("active");
    $('.block__posts').removeClass('active');
    let hrefId = $(this).attr("data-href");

    let postItems = document.querySelectorAll(".block__posts");
    postItems.forEach((item) => {
      if ($(item).attr("id") === hrefId) {
        $(item).addClass("active");
      }
    });
  });
});
