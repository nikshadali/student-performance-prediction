from src.models.schema import StudentInput
from src.services.prediction_service import PredictionService


if __name__ == "__main__":
    service = PredictionService()

    student = StudentInput(
        school="GP",
        sex="F",
        age=17,
        address="U",
        famsize="GT3",
        Pstatus="T",
        Medu=3,
        Fedu=3,
        Mjob="services",
        Fjob="other",
        reason="course",
        guardian="mother",
        traveltime=1,
        studytime=2,
        failures=0,
        schoolsup="yes",
        famsup="yes",
        paid="no",
        activities="yes",
        nursery="yes",
        higher="yes",
        internet="yes",
        romantic="no",
        famrel=4,
        freetime=3,
        goout=3,
        Dalc=1,
        Walc=1,
        health=3,
        absences=4,
        G1=12,
        G2=14,
    )

    prediction = service.predict(student)

    print(f"Predicted Final Grade (G3): {prediction:.2f}")