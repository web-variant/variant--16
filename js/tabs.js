jQuery(document).ready(function ($) {
	$('.block__button-span').on('click', function () {
		// Убираем активный класс у всех кнопок и вкладок
		$('.block__button-span').removeClass('active')
		$('.block__posts').removeClass('active')

		// Добавляем активный класс текущей кнопке и соответствующей вкладке
		$(this).addClass('active')
		var tabId = $(this).data('href')
		$('#' + tabId).addClass('active')
	})
})
