let main=document.querySelector(`main`)
let btn=document.querySelector(`button`)
let arr=["hello my name is Gunjeet","Going with the flow","Learning the Javascipt"]
btn.addEventListener(`click`,function(){

  let num=Math.floor(Math.random()*arr.length);

  let y = Math.random()*100
  let x = Math.random()*100
  let r=Math.random()*100
  let h1=document.createElement(`h1`)
  h1.innerHTML=`${arr[num]}`
  h1.style.color=`white`
  h1.style.position=`absolute`
  h1.style.left=`${x}%`
  h1.style.top=`${y}%`
  h1.style.rotate=`${r}deg`
  main.appendChild(h1)
})
