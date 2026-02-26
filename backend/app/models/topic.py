from datetime import datetime

from sqlalchemy import DateTime, Enum, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base
from app.models.enums import StudyStatus


class Topic(Base):
    __tablename__ = "topics"

    id: Mapped[int] = mapped_column(primary_key=True)
    note_id: Mapped[int] = mapped_column(ForeignKey("notes.id", ondelete="CASCADE"), index=True)
    name: Mapped[str] = mapped_column(String(255), nullable=False, index=True)
    summary: Mapped[str | None] = mapped_column(Text, nullable=True)

    # SM-2 simplificado
    easiness_factor: Mapped[float] = mapped_column(Float, default=2.5, nullable=False)
    interval_days: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    repetition_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    next_review_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True, index=True)
    last_review_at: Mapped[datetime | None] = mapped_column(DateTime, nullable=True)
    retention_score: Mapped[float] = mapped_column(Float, default=0.0, nullable=False)
    status: Mapped[StudyStatus] = mapped_column(Enum(StudyStatus), default=StudyStatus.new, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, nullable=False)

    note = relationship("Note", back_populates="topics")
    questions = relationship("Question", back_populates="topic", cascade="all, delete-orphan")
    reviews = relationship("ReviewEvent", back_populates="topic", cascade="all, delete-orphan")
