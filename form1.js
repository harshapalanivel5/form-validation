document.getElementById("formvalidation").addEventListener('submit',function(event){
    event.preventDefault();
     let username = document.getElementById("username").value
    let email = document.getElementById("email").value.trim()
    let password = document.getElementById("password").value.trim()
    let confirm = document.getElementById("confirm").value.trim() 
    
    let usernamepattern = /^[A-Za-z]+ [A-Za-z]+$/
    let emailpattern = /^[a-z0-9]+@[a-z]{4,}\.[a-z]{2,}$/
    
    let isvalid = true
    
    if (username == ""){
        document.getElementById("usererror").innerText = "Name is required" 
        isvalid = false    
    }
    else if(!usernamepattern.test(username)){
        document.getElementById("usererror").innerText ="*enter your full name"
        isvalid = false
    }
    else if( usernamepattern.test(username)){
        document.getElementById("usererror").innerText =""
        isvalid = true    
    }
    if (email == ""){
         document.getElementById("emailerror").innerText = "Email is required" 
        isvalid = false
    }
    else if(!emailpattern.test(email)){
        document.getElementById("emailerror").innerText ="*enter   the valid email" 
        isvalid = false    
    }
    else if( emailpattern.test(email)){
        document.getElementById("emailerror").innerText =""  
        isvalid = true
      }
    if (password == ""){
        document.getElementById("passworderror").innerText = "Password is required"   
        isvalid = false   
    }
    else if(password.length <=3 && password.length>=10){
        document.getElementById("passworderror").innerText = "Password is in between 3 to 10 character" 
        isvalid = false     

    }
    else if (password.length >3 && password.length<10){
        document.getElementById("passworderror").innerText = "" 
        isvalid = true     
       }
    if (confirm == ""){
        document.getElementById("confirmerror").innerText = "Confirm password is required"  
        isvalid = false    
    }
    else if (confirm != password){
        document.getElementById("confirmerror").innerText = "Confirm password is not matched " 
        isvalid = false
    }
    else if (confirm == password){
        document.getElementById("confirmerror").innerText = ""
        isvalid = true
    }
    

    if (isvalid == true){

    
    const user ={
        username:username,
        email:email,
        password:password
    }


    localStorage.setItem(email,JSON.stringify(user))
    alert("submited sucessfully !!!")
    document.getElementById("formvalidation").reset();
    }

    else if( isvalid ==false){
        alert("enter corect data !!!")
    }

})



