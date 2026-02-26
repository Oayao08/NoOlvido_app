import enum


class StudyStatus(str, enum.Enum):
    new = "new"
    learning = "learning"
    review = "review"
    mastered = "mastered"
    at_risk = "at_risk"


class NoteSourceType(str, enum.Enum):
    pdf = "pdf"
    text = "text"
