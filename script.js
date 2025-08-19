let pass = document.getElementById("password");
let copy = document.getElementById("img1");


let upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lower = "abcdefghijklmnopqrstuvwxyz"
let num = "123456789";
let sym = '!@#$%^&*()_+{}?><:';
let allchar  = upper+lower+num+sym;
let length = 12;
copy.addEventListener("click", function () {
    if (pass.value === '') {
        alert('Enter password');
    } else {
       navigator.clipboard.writeText(pass.value).then(function(){
        alert("copied pass")
       }).catch(function(){
        alert("uaskjbdc ")
       })
    //     navigator.clipboard.writeText(pass.value)
    //         .then(() => alert('Copied to clipboard!'))
    //         .catch(err => alert("Failed to copy"));

    }
});


function random1(){
    let rpassword = '';

    while(length>rpassword.length){
        let index = Math.floor(allchar.length*Math.random());
        rpassword = rpassword+allchar[index];
    }
    pass.value=rpassword;

    
}

