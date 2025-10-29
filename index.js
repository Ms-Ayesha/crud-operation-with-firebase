import express from "express";
import cors from "cors";
import { db, users } from "./config.js";
import {
    addDoc,
    getDocs,
    getDoc,
    doc,
    updateDoc,
    deleteDoc,
} from "firebase/firestore";

const app = express();
app.use(express.json());
app.use(cors());

app.post("/create", async (req, res) => {
    try {
        const data = req.body;
        await addDoc(users, data);
        res.send({ msg: "User added!" });
    } catch (err) {
        res.status(500).send({ err: err.message });
    }
});


app.get("/read", async (req, res) => {
    try {
        const snap = await getDocs(users);
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        res.send(list);
    } catch (err) {
        res.status(500).send({ err: err.message });
    }
});


app.get("/read/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const ref = doc(db, "Users", id);
        const snap = await getDoc(ref);

        if (snap.exists()) {
            res.send({ id: snap.id, ...snap.data() });
        } else {
            res.status(404).send({ err: "User not found" });
        }
    } catch (err) {
        res.status(500).send({ err: err.message });
    }
});


app.put("/update/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const data = req.body;
        const ref = doc(db, "Users", id);
        await updateDoc(ref, data);
        res.send({ msg: "User updated!" });
    } catch (err) {
        res.status(500).send({ err: err.message });
    }
});


app.delete("/delete/:id", async (req, res) => {
    try {
        const id = req.params.id;
        await deleteDoc(doc(db, "Users", id));
        res.send({ msg: "User deleted!" });
    } catch (err) {
        res.status(500).send({ err: err.message });
    }
});


const port = 5000;

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`)
});
