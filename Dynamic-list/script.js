const ul = document.getElementById("list");
const addBtn = document.getElementById("addBtn");

addBtn.addEventListener('click', () => {
    const input = document.getElementById("input");
    if(input.value === "") {
        alert('Mat kar bhai!');
        return;
    }
    
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = input.value;

    const delBtn = document.createElement('button');
    delBtn.textContent = "Delete item";
    delBtn.classList.add("delete");

    const editBtn = document.createElement('button');
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");

    editBtn.addEventListener('click', () => {
        const editInput = document.createElement("input");
        editInput.value = span.textContent;

        const saveBtn = document.createElement("button");
        saveBtn.textContent = "Save";
        saveBtn.classList.add("save");


        li.innerHTML = "";
        li.appendChild(editInput);
        li.appendChild(saveBtn);

        saveBtn.addEventListener("click", () => {
            span.textContent = editInput.value;

            li.innerHTML = "";
            li.appendChild(span);
            li.appendChild(editBtn);
            li.appendChild(delBtn);
        });
    });

    delBtn.addEventListener('click', () => {
        li.remove();
    })

    li.innerText = input.value;
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    ul.appendChild(li);

    input.value = "";
})