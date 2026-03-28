document.querySelector("form").addEventListener("submit", getdata);

function getdata(e) {
    e.preventDefault();
    const taskName = document.querySelector("#task").value;
    const taskPriority = document.querySelector("#priority").value;

    let taskObj = {
        taskName,
        taskPriority
    };

    console.log(taskObj);
    displayTable(taskObj);
}

function displayTable(taskObj) {
    const row = document.createElement("tr");

    const td1 = document.createElement("td");
    td1.innerText = taskObj.taskName;

    const td2 = document.createElement("td");
    td2.innerText = taskObj.taskPriority;

    td2.addEventListener("click", function Priority() {
        if (td2.innerText.includes("High")) {
            td2.innerText = "Low"
        } else {
            td2.innerText = "High"
        }
    });


    const td3 = document.createElement("td");
    const st = document.createElement("img");
    st.src = "./star.png";  
    st.width = 20;
    st.height = 20;
    td3.append(st);

    st.addEventListener("click", function satrcol() {
        if (st.src.includes("star.png")) {
            st.src = "./stary.png"; 

        } else {
            st.src = "./star.png"; 
        }
    });

    row.append(td1, td2, td3);
    document.querySelector("tbody").append(row);
    // document.querySelector("form").reset();

}