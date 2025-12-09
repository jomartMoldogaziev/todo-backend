import  express  from "express";
import cors from "cors";
import todoRouter from "./routes/todo.route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/todos", todoRouter);


app.listen(5000, () => {
  console.log("Server is running on http://localhost:5000");
});