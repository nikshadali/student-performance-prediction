from src.data.loader import load_student_data
from src.config import TARGET_COLUMN
from src.features.preprocessor import preprocessor


df = load_student_data()

from src.data.loader import load_student_data
from src.data.splitter import split_features_target, split_train_test


df = load_student_data()

X, y = split_features_target(df)

X_train, X_test, y_train, y_test = split_train_test(X, y)

print("X shape:", X.shape)
print("y shape:", y.shape)

print("Training shape:", X_train.shape)
print("Testing shape:", X_test.shape)