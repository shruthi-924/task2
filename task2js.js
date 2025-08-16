function validateForm() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const feedback = document.getElementById("formFeedback");
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!name || !email || !message) {
      feedback.textContent = "All fields are required.";
      feedback.style.color = "red";
      return false;
    }
  
    if (!emailRegex.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.style.color = "red";
      return false;
    }
  
    feedback.textContent = "Form submitted successfully!";
    feedback.style.color = "green";
    return false; // Prevent actual form submission for demo
  }
  
  // To-Do List
  function addTask() {
    const input = document.getElementById("todoInput");
    const taskText = input.value.trim();
    const list = document.getElementById("todoList");
  
    if (taskText === "") return;
  
    const li = document.createElement("li");
    li.textContent = taskText;
  
    const btn = document.createElement("button");
    btn.textContent = "Remove";
    btn.className = "remove-btn";
    btn.onclick = () => li.remove();
  
    li.appendChild(btn);
    list.appendChild(li);
    input.value = "";
  }