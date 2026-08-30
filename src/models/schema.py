from dataclasses import asdict, dataclass


@dataclass
class StudentInput:
    school: str
    sex: str
    age: int
    address: str
    famsize: str
    Pstatus: str
    Medu: int
    Fedu: int
    Mjob: str
    Fjob: str
    reason: str
    guardian: str
    traveltime: int
    studytime: int
    failures: int
    schoolsup: str
    famsup: str
    paid: str
    activities: str
    nursery: str
    higher: str
    internet: str
    romantic: str
    famrel: int
    freetime: int
    goout: int
    Dalc: int
    Walc: int
    health: int
    absences: int
    G1: int
    G2: int

    def __post_init__(self):
        if not 15 <= self.age <= 22:
            raise ValueError("age must be between 15 and 22")

        if not 0 <= self.Medu <= 4:
            raise ValueError("Medu must be between 0 and 4")

        if not 0 <= self.Fedu <= 4:
            raise ValueError("Fedu must be between 0 and 4")

        if not 1 <= self.traveltime <= 4:
            raise ValueError("traveltime must be between 1 and 4")

        if not 1 <= self.studytime <= 4:
            raise ValueError("studytime must be between 1 and 4")

        if not 0 <= self.failures <= 3:
            raise ValueError("failures must be between 0 and 3")

        if not 1 <= self.famrel <= 5:
            raise ValueError("famrel must be between 1 and 5")

        if not 1 <= self.freetime <= 5:
            raise ValueError("freetime must be between 1 and 5")

        if not 1 <= self.goout <= 5:
            raise ValueError("goout must be between 1 and 5")

        if not 1 <= self.Dalc <= 5:
            raise ValueError("Dalc must be between 1 and 5")

        if not 1 <= self.Walc <= 5:
            raise ValueError("Walc must be between 1 and 5")

        if not 1 <= self.health <= 5:
            raise ValueError("health must be between 1 and 5")

        if self.absences < 0:
            raise ValueError("absences cannot be negative")

        if not 0 <= self.G1 <= 20:
            raise ValueError("G1 must be between 0 and 20")

        if not 0 <= self.G2 <= 20:
            raise ValueError("G2 must be between 0 and 20")

    def to_dict(self):
        return asdict(self)