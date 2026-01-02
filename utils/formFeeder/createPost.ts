class createPostBuzzPage{
    public postTitle:string;
    public uploadFile:string;
    
    constructor(cp:createPost){
    this.postTitle = '';
    this.uploadFile = '';
    }   
   
}
class createPost{
    private cUp:createPostBuzzPage;
    //setters
    setpostTitle(title:string):createPost{
        this.cUp.postTitle=title;
        return this;
    }
    setUpoadFile(file:string):createPost{
        this.cUp.uploadFile=file;
        return this;
    }

    //getter
    getpostTitle():string{
        return this.cUp.postTitle;
    }
    getUpoadFile():string{
        return this.cUp.uploadFile;
    }

    build():createPostBuzzPage{
        return new createPostBuzzPage(this);
    }
}
