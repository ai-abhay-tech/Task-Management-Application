const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) {
      res.send(err);
    } else {
      res.send(result);
    }
  });
});

router.post("/", (req, res) => {

  const {
    title,
    description,
    status,
    user_id
  } = req.body;

  const sql = `
    INSERT INTO tasks
    (title, description, task_status, user_id)
    VALUES (?, ?, ?, ?)
  `;

  db.query(

    sql,

    [title, description, status, user_id],

    (err, result) => {

      if(err){
        res.send(err);
      }

      else{
        res.send("Task Added");
      }

    }

  );

});

router.put("/:id", (req, res) => {
  const { title, description, status } = req.body;

  const sql =
    "UPDATE tasks SET title=?, description=?, status=? WHERE id=?";

  db.query(
    sql,
    [title, description, status, req.params.id],
    (err, result) => {
      if (err) {
        res.send(err);
      } else {
        res.send("Task Updated");
      }
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) {
        res.send(err);
      } else {
        res.send("Task Deleted");
      }
    }
  );
});

module.exports = router;