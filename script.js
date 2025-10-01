
let eduCount = 0;
let expCount = 0;
let skillCount = 0;

function addSkill() {
  skillCount++;
  const skillDiv = document.createElement("div");
  skillDiv.innerHTML = `<input type='text' id='skill${skillCount}' placeholder='Skill ${skillCount}' oninput='updateResume()'>`;
  document.getElementById("skillsSection").appendChild(skillDiv);
}


function addEducation() {
  eduCount++;
  const eduDiv = document.createElement("div");
  eduDiv.innerHTML = `<textarea id='edu${eduCount}' placeholder='Education ${eduCount}' oninput='updateResume()'></textarea>`;
  document.getElementById("educationSection").appendChild(eduDiv);
}

function addExperience() {
  expCount++;
  const expDiv = document.createElement("div");
  expDiv.innerHTML = `<textarea id='exp${expCount}' placeholder='Experience ${expCount}' oninput='updateResume()'></textarea>`;
  document.getElementById("experienceSection").appendChild(expDiv);
}

function updateResume() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const summary = document.getElementById("summary").value;
  


 const skillsArray = [];

  const skillCheckboxes = document.querySelectorAll("input[name='skills']:checked");
  skillCheckboxes.forEach(cb => {
    if (cb.value.trim() !== "") {
      skillsArray.push(cb.value.trim());
    }
  });

  for (let i = 1; i <= skillCount; i++) {
    const skillInput = document.getElementById(`skill${i}`);
    if (skillInput && skillInput.value.trim() !== "") {
      skillsArray.push(skillInput.value.trim());
    }
  }

  const skillsHTML = skillsArray.map(skill => `<li>${skill}</li>`).join("");
let educations = "";
for (let i = 1; i <= eduCount; i++) {
  const edu = document.getElementById(`edu${i}`)?.value;
  if (edu) educations += `<p>${edu.replace(/\n/g, "<br>")}</p>` ;
}
  

  let experiences = "";
  for (let i = 1; i <= expCount; i++) {
    const exp = document.getElementById(`exp${i}`)?.value;
    if (exp) experiences += `<p>${exp.replace(/\n/g, "<br>")}</p>`;
  }

  
  const output = `
    <h3>${name}</h3>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>About Me:</strong> ${summary}</p>
    <p><strong>Skills:</strong></p>
    <ul>${skillsHTML}</ul>
    <p><strong>Education:</strong></p>
    ${educations}
    <p><strong>Experience:</strong></p>
    ${experiences}
  `;

  document.getElementById("output").innerHTML = output;
}


function clearForm() {
  document.getElementById("resumeForm").reset();
  document.getElementById("educationSection").innerHTML = "";
  document.getElementById("experienceSection").innerHTML = "";
  document.getElementById("output").innerHTML = "";
  eduCount = 0;
  expCount = 0;
  skillCount = 0;
  updateResume(); 
}


function downloadResume() {
  const element = document.getElementById("resumePreview");
  setTimeout(() => {
    html2pdf().from(element).save("My_Resume.pdf");
  }, 300); 
}



window.onload = () => {
  document.getElementById("name").addEventListener("input", updateResume);
  document.getElementById("email").addEventListener("input", updateResume);
  document.getElementById("phone").addEventListener("input", updateResume);
  document.getElementById("summary").addEventListener("input", updateResume);
  const skillCheckboxes = document.querySelectorAll("input[name='skills']");
  skillCheckboxes.forEach(cb => cb.addEventListener("change", updateResume));

}

