    let myLeads = []
    let myLeadsfromLocalStorage = JSON.parse(localStorage.getItem("myLeads")) || []
    const inputEl = document.getElementById("inputt")
    let inputBtn = document.getElementById("savebutton") 
    const ulEl = document.getElementById("unlist")
    let deleteBtn = document.getElementById("deletebutton")
    let tabBtn = document.getElementById("tabs")
    myLeads = myLeadsfromLocalStorage
    tabBtn.addEventListener("click",function() {
        chrome.tabs.query({active:true , currentWindow: true }, function(tab){
        myLeads.push(tab[0].url)
        localStorage.setItem("myLeads",JSON.stringify(myLeads))
        render(myLeads)
        })
    })
     function render(leads) {    
        let listItem = ""
        for (let i = 0; i < leads.length ; i++) {
    
            listItem += `<li>
                            <a target='_blank' href="${leads[i]}">
                            ${leads[i]}</a>
                        </li>`
        }            
        ulEl.innerHTML = listItem
    }    
    render(myLeads)    
    inputBtn.addEventListener("click", function() {
        myLeads.push(inputEl.value)
        localStorage.setItem("myLeads",JSON.stringify(myLeads))
        inputEl.value = ""
        render(myLeads)
    })  
   
    deleteBtn.addEventListener("click", function() {
        localStorage.removeItem("myLeads")
        myLeads = []
        render(myLeads)
        inputEl.value = ""
    })