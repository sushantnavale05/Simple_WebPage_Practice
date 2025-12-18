// DOM Selection

const form = document.getElementById("userForm");
const result = document.getElementById("result");

// Event Handling
form.addEventListener("submit",function(event){
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    // Checkbox values
    const skills = [];
    document.querySelectorAll('input[type= "checkbox"]:checked')
    .forEach(cb => skills.push(cb.value));

    // Condition
    if(name === " " || email === " "){

        result.textContent = "Please fill in all fields.";
        result.style.color = "red";
    }
    else if(skills.length === 0)
    {
        result.textContent = "Please select at Least one skill.";
        result.style.color = "orange";
    }
    else
    {
        result.textContent = `Hello ${name}, your email is ${email} Skills are ${skills.join(" , ")} .`;
        result.style.color = "green";
    }
});
    

