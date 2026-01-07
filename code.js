"use strict";

function add(){
    document.getElementById("date").value = new Date().toLocaleDateString("en-UK");
    session.add();
}

function edit(){
    session.edit();
}

function deleteItem(){
    session.deleteItem();
}

function download(){
   session.download();
}

function upload(){
    session.upload();
}

function submit(){
    session.takeInputs();
    if(session.getDoing() == ""){
        return
    }
    if(session.getDoing() == "add"){
        saveFile.add(session.module, session.topic, session.length, session.date);
        saveFile.save();
        saveFile.restore();
    }
    if(session.getDoing() == "edit"){
        if(session.topic == ""){
            return
        }
        saveFile.edit();
        saveFile.save();
        saveFile.restore();
    }
}

class Session{
    constructor(){
        this.doing = "";
    }

    takeInputs(){
        this.module = document.getElementById("module").value;
        this.topic = document.getElementById("topic").value;
        this.length = document.getElementById("length").value;
        this.date = document.getElementById("date").value;
    }

    add(){
        this.doing = "add";
    }

    edit(){
        this.doing = "edit";
    }

    deleteItem(){
        this.doing = "delete";
    }

    download(){
        this.doing = "download";
    }

    upload(){
        this.doing = "upload";
    }

    getDoing(){
        return this.doing;
    }
}

let session = new Session();

class SaveFile{
    constructor(){
        this.data = [];
        this.index = 0;
    }

    restore(){
        this.data = JSON.parse(window.localStorage.save);
        document.getElementById("recentlyAdded").innerHTML = "";
        for(let i=0; i < this.data.length; i++){
            document.getElementById("recentlyAdded").innerHTML += "\nModule: " + this.data[i].module + " | \nTopic: " + this.data[i].topic + " | \nLength: " + this.data[i].length + " | \nDate: " + this.data[i].date + " | <br>";
        }
    }

    save(){
        window.localStorage.save = JSON.stringify(this.data);
    }

    add(module, topic, length, date){
        if(this.search() == true){
            return;
        }
        this.data.push({
            "module": module,
            "topic": topic,
            "length": length,
            "date": date
        });
    }

    search(){
        if(window.localStorage.save == null){
            return false;
        }
        for(let i=0; i < this.data.length; i++){
            if(this.data[i].topic === session.topic){
                this.index = i;
                document.getElementById("module").value = this.data[i].module;
                document.getElementById("length").value = this.data[i].length;
                document.getElementById("date").value = this.data[i].date;
                return true;
            }
        }
        return false
    }

    edit(){
        this.search();
        this.data[this.index] = {
            "module": session.module,
            "topic": session.topic,
            "length": session.length,
            "date": session.date
        };
    }
}

let saveFile = new SaveFile();

if(window.localStorage.save){
    saveFile.restore();
}
