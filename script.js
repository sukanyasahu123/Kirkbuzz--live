let totalRuns = 156;
let wickets = 3;
let balls = 2;
function updateScore() {
    document.getElementById("runs").innerText =
        totalRuns + "/" + wickets;
    let overs = Math.floor(balls / 6);
    let remainingBalls = balls % 6;
    document.getElementById("overs").innerText =
        overs + "." + remainingBalls;
}
function addCommentary(message) {
    const feed = document.getElementById("feed");
    const li = document.createElement("li");
    li.innerText = message;
    feed.prepend(li);
}
function addRun(run) {
    totalRuns += run;
    balls++;
    updateScore();
    addCommentary(
        run + " run" + (run > 1 ? "s" : "") + " scored!"
    );
}
function addWicket() {
    if (wickets >= 10) {
        addCommentary("All out! Innings completed.");
        return;
    }
    wickets++;
    balls++;
    updateScore();
    addCommentary("WICKET! India loses a wicket.");
}
function submitPrediction() {
    const prediction =
        document.getElementById("prediction").value;
    const result =
        document.getElementById("predictionResult");
    if (prediction === "" || Number(prediction) < 0) {
        result.innerText = "Please enter a valid prediction.";
        return;
    }
    result.innerText =
        "Your prediction of " + prediction +
        " runs is submitted successfully!";
}
function analyzeMatch() {
    const result = document.getElementById("aiResult");
    let analysis = "";
    if (wickets >= 7) {
        analysis =
            "India has lost several wickets. " +
            "The remaining batters need to play carefully.";
    } else if (totalRuns >= 180) {
        analysis =
            "India has scored well! " +
            "A strong finish can help build a competitive total.";
    } else {
        analysis =
            "India needs a strong finish! " +
            "The batters should focus on scoring runs " +
            "while protecting their wickets.";
    }
 result.innerText =
        "🤖 AI Match Analysis: " + analysis;
}
