 let todo = [];

 let request = prompt("Please Enter your Request:");

 while (true){
       if(request == "Quit"){
          console.log("Quitting App");
          break;
     }

       if(request == "List"){
          console.log("----------------");
        for(let i = 0; i<todo.length; i++){
          console.log(i , todo[i]);
        }
     }

       else if(request == "Add"){
        let items = prompt("Enter Items to Add:");
        todo.push(items);
          console.log("Item Added");
     }

       else if(request == "Delete"){
        let index = prompt("Enter Index of Item to Delete:");
        todo.splice(index , 1);
          console.log("Item Deleted");
     }
       else{
          console.log("Invalid Request");
     }
     request = prompt("Please Enter your Request:");
 }