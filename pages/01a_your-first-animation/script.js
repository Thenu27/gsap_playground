gsap.to('.card',{
    opacity:1,
    duration:0.5,
    scale:1,
    onComplete: ()=>{
        gsap.to('.card',{
            y:-20,
            yoyo:true,
            repeat:-1,
            duration:0.5,
        })

    }
})

gsap.to('.card',{
      boxShadow: "0 20px 80px rgba(29, 209, 161, 0.6)",
      repeat:-1,
      yoyo:true,
      duration:0.5,
      
    
})