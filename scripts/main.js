$(window).scroll(function(){
    let position = $(this).scrollTop();
    if(position >= 700 ){
        $('.award-text').addClass('fromRight')
        $('.award-img').addClass('fromLeft')
    }else{
        $('.award-text').removeClass('fromRight')
        $('.award-img').removeClass('fromLeft')
    }
})

$(window).scroll(function(){
    let position = $(this).scrollTop();
    if(position >= 4400 ){
        $('.card-1').addClass('movefromRight')
        $('.card-2').addClass('movefromBottom')
        $('.card-3').addClass('movefromLeft')
    }else{
        $('.card-1').removeClass('movefromRight')
        $('.card-2').removeClass('movefromBottom')
        $('.card-3').removeClass('movefromLeft')
    }
})


