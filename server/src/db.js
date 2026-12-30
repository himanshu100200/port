import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const dir=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../data");
fs.mkdirSync(dir,{recursive:true});
const db=new Database(process.env.DB_PATH || path.join(dir,"portfolio.sqlite"));
db.pragma("journal_mode = WAL");
db.exec(`
CREATE TABLE IF NOT EXISTS profile(id INTEGER PRIMARY KEY CHECK(id=1),data TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS projects(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,description TEXT NOT NULL DEFAULT '',technologies TEXT NOT NULL DEFAULT '[]',github TEXT NOT NULL DEFAULT '',demo TEXT NOT NULL DEFAULT '',featured INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS skills(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT NOT NULL,category TEXT NOT NULL DEFAULT 'Technical');
CREATE TABLE IF NOT EXISTS certificates(id INTEGER PRIMARY KEY AUTOINCREMENT,title TEXT NOT NULL,issuer TEXT NOT NULL DEFAULT '',date TEXT NOT NULL DEFAULT '',url TEXT NOT NULL DEFAULT '',credential_id TEXT NOT NULL DEFAULT '');
`);
try { db.exec("ALTER TABLE certificates ADD COLUMN credential_id TEXT NOT NULL DEFAULT ''"); } catch {}
const profile={name:"Himanshu",headline:"BTech CSE | AI/ML Student",location:"Kangra, Himachal Pradesh, India",about:"I'm a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Jaypee University of Information Technology. I enjoy building practical software, exploring intelligent technologies, and turning ideas into useful digital experiences. I'm continuously strengthening my skills in programming, web development and AI/ML through hands-on projects.",college:"Jaypee university of Information and Technology",education:"BTech – Computer Science & Engineering (AI/ML), 2nd Year",school:"Sainik School Sujanpur Tira",email:"himanshu3549@gmail.com",github:"https://github.com/himanshu100200",linkedin:"https://www.linkedin.com/in/himanshu-chaudhary-926361407/",photoUrl:"",resumeUrl:"/resume.pdf"};
if(!db.prepare("SELECT id FROM profile WHERE id=1").get()) db.prepare("INSERT INTO profile(id,data) VALUES(1,?)").run(JSON.stringify(profile));
if(db.prepare("SELECT COUNT(*) n FROM projects").get().n===0){
 const add=db.prepare("INSERT INTO projects(title,description,technologies,github,demo,featured) VALUES(?,?,?,?,?,1)");
 add.run("HK PriceHunt – Price Comparison Website","A full-stack product price comparison website that lets users search for products and compare shopping results through Google Shopping data. Built with a responsive dark interface, Node.js/Express backend and SerpApi integration.",JSON.stringify(["HTML","CSS","JavaScript","Node.js","Express","SerpApi"]),"https://github.com/himanshu100200/price-compare","https://price-compare-m65h.onrender.com");
 add.run("RAG-based PDF Question Answering Bot","A retrieval-augmented question-answering app that loads PDFs, splits and embeds their content, stores vectors in ChromaDB, retrieves relevant passages and generates answers with IBM watsonx.ai. Includes a Gradio interface for asking questions over uploaded documents.",JSON.stringify(["Python","LangChain","IBM watsonx.ai","WatsonxEmbeddings","ChromaDB","PyPDFLoader","Gradio"]),"","");
 add.run("HK Music – Music Discovery App","A YouTube-powered music discovery web app with song and artist search, curated genre shortcuts, track cards and an embedded YouTube player. Designed as a mobile-friendly web app that can be packaged for Android using Capacitor.",JSON.stringify(["HTML","CSS","JavaScript","Node.js","Express","YouTube Data API v3","Capacitor"]),"","");
 add.run("TASKORA – Student Task & Deadline Manager","A student productivity dashboard for managing assignments and deadlines, with a task list, calendar, priority tracking and integrations for Moodle calendar imports, Google Classroom coursework and read-only Gmail assignment discovery. Includes approval before detected email tasks are added.",JSON.stringify(["React","Vite","Node.js","Express","SQLite","Google APIs","OAuth 2.0","ical.js"]),"","");
}
if(db.prepare("SELECT COUNT(*) n FROM skills").get().n===0){const s=db.prepare("INSERT INTO skills(name,category) VALUES(?,?)");["C++","Python","HTML","CSS","JavaScript","SQL","AI/ML"].forEach(x=>s.run(x,"Technical"));}
if(db.prepare("SELECT COUNT(*) n FROM certificates").get().n===0){
 const c=db.prepare("INSERT INTO certificates(title,issuer,date,url,credential_id) VALUES(?,?,?,?,?)");
 const linkedin="https://www.linkedin.com/in/himanshu-chaudhary-926361407/";
 c.run("Project: Generative AI Applications with RAG and LangChain","IBM","Aug 2026",linkedin,"SMA0X7MY0YBG");
 c.run("Fundamentals of AI Agents Using RAG and LangChain","IBM","Jun 2026",linkedin,"AW4YLAKRUVK8");
 c.run("Gen AI Foundational Models for NLP & Language Understanding","IBM","Jun 2026",linkedin,"NKFL78OZUSOJ");
 c.run("Generative AI and LLMs: Architecture and Data Preparation","IBM","May 2026",linkedin,"UO7XZF6W08DF");
}
export default db;