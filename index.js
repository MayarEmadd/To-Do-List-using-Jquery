$(document).ready(function () {

    $(".tab").click(function () {

        // remove active from all tabs
        $(".tab").removeClass("active");

        // add active to clicked tab
        $(this).addClass("active");

        // hide all contents
        $(".content").removeClass("active");

        // get tab number
        let tabNumber = $(this).data("tab");

        // show selected content
        $("#tab-" + tabNumber).addClass("active");

    });

});

/////////////////////////////////////////////////////////////////////////

$(document).ready(function () {

    // Add Task
    $("#addBtn").click(function () {

        let taskText = $("#taskInput").val();

        // prevent empty task
        if (taskText.trim() === "") {
            alert("Please enter a task");
            return;
        }

        // create list item
        let newTask = `
            <li>
                ${taskText}
                <button class="delete">Delete</button>
            </li>
        `;

        // add task to list
        $("#taskList").append(newTask);

        // clear input
        $("#taskInput").val("");
    });


    // Delete Task (Event Delegation)
    $("#taskList").on("click", ".delete", function () {
        $(this).parent().remove();
    });

});