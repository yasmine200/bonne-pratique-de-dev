// librairie d'envoi (genre sendgrid)
const sendgrid = {
    async send({ to, subject, text }) {
      console.log('[sendgrid] email envoyé à', to);
      console.log(subject);
      console.log(text);
    },
  };
  
  // provider qui utilise sendgrid
  class SendGridMailProvider {
    constructor() {
      this.client = sendgrid; // on garde la lib ici
    }
  
    async send(data) {
      return this.client.send(data); // on envoie juste avec sendgrid
    }
  }
  
  // provider pour les tests
  class FakeMailProvider {
    constructor() {
      this.sentEmails = []; // pour voir ce qui a "été envoyé"
    }
  
    async send(data) {
      this.sentEmails.push(data);
      console.log("[fake] email simulé");
    }
  }
  
  // service métier
  class EmailService {
    constructor(mailProvider) {
      this.mailProvider = mailProvider; // on injecte le provider
    }
  
    async sendWelcomeEmail(user) {
      const subject = "Bienvenue sur notre plateforme";
      const text = `Bonjour ${user.firstName},
  
  Merci pour votre inscription.
  
  À bientôt !`;
  
      // on utilise le provider au lieu d'utiliser sendgrid direct
      await this.mailProvider.send({
        to: user.email,
        subject,
        text
      });
    }
  }
  
  // utilisation "normal"
  const user = { firstName: "Kenan", email: "kenan@example.com" };
  const provider = new SendGridMailProvider();
  const emailService = new EmailService(provider);
  emailService.sendWelcomeEmail(user);
  
  // test
  async function test() {
    const fake = new FakeMailProvider();
    const testService = new EmailService(fake);
  
    await testService.sendWelcomeEmail({ firstName: "Alice", email: "alice@example.com" });
    console.log(fake.sentEmails); // pour vérifier
  }
  
  test();