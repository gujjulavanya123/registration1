document.getElenentById("registrationForm").addEventListener("submit",function(e){
    e.preventDefault();
    //Simulating sucessful registration
    const sucessMesssage = document.getElementById("sucessMessage");
    sucessMesssage.classList.remove("hidden");
    //Resetting the form
    this.reset();
});