console.log("HELLO");
console.log(1+1);
console.log("ini hari\n jumat")
prompot('masukkan nama')

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Masukkan tugas terlebih dahulu!");
        return;
    }

    let taskList = document.getElementById("taskList");
    let li = document.createElement("li");
    li.innerHTML = `${taskText} <button class="delete" onclick="removeTask(this)">Hapus</button>`;
    taskList.appendChild(li);

    taskInput.value = "";
}

//  function removeTask(button) {
//     button.parentElement.remove();
// }

function removeTask(button) {
    button.parentElement.remove();
    let listItem = button.parentElement; // Ambil elemen <li>
    let textItem = listItem.querySelector("span"); // Ambil teks dalam <li>
    textItem.classList.add("container");
}
//     let listItem = button.parentElement; // Ambil elemen <li>
//     let textItem = listItem.querySelector("span"); // Ambil teks dalam <li>
  
//     // Tambahkan efek coret terlebih dahulu
//     textItem.classList.add("container");
  
//     // Tunggu sebentar sebelum menghapus elemen
//     setTimeout(() => {
//       listItem.remove();
//     }, 1000); // Hapus setelah 1 detik
//   }
  