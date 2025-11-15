import express from "express";
import { getBook } from "../controller/book.controller.js";

// 어떤 URL로 요청이 들어왔을 때 어떤 함수를 실행할지
const router = express.Router();

// get("URL에 연결", getBook 함수를)
router.get("/", getBook);

export default router;
