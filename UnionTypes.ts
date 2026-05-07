//====================== Union Types =====================//

type JowaType = "ex" | "current" | "kabit";

type SomeUnion = string | number | boolean;

//------------------ Example ------------------

type Status = "loading" | "success" | "error";

let apiStatus: Status;

apiStatus = "loading"; // allowed
apiStatus = "success"; // allowed
apiStatus = "error"; // allowed

apiStatus = "done"; // not allowed
