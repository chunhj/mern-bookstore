import Book from "../model/book.model.js";

// 비동기 함수(Async Function) getBook 내보내기(export)
export const getBook = async (req, res) => {
  try {
    /* `Book.find()`의 실행이 **완료될 때까지 기다렸다가 결과를 받는** `await`는 `async` 함수 내에서만 O
    `await`이 있는 줄만 “잠시 기다림”, 나머지 코드는 계속 실행되는 비동기(asynchronous) 처리 */
    const book = await Book.find();
    console.log({ book });
    // 클라이언트에 200(성공(요청 정상 처리) 코드) 응답
    // Mongoose 문서를 JSON 데이터로 변환
    res.status(200).json(book);
  } catch (error) {
    console.log("Error: ", error);
    // 클라이언트에 500(서버 내부 오류(Internal Server Error) 코드) 응답
    // 400: 잘못된 요청 (Bad Request), 404: 찾을 수 없음 (Not Found)
    res.status(500).json(error);
  }
};

console.log("Found books:", Book);
