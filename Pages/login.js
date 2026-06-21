class LoginPage {
    constructor(page) {
        this.page = page;
        this.username=  page.locator("//input[@id='username']");
        this.password=  page.locator("//input[@id='password']");
        this.submitButton=  page.locator("//button[@id='submit']");
    }



    async LogintoApplication(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.submitButton.click();
    }

    
}

module.exports =LoginPage;