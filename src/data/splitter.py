from sklearn.model_selection import train_test_split

from src.config import TARGET_COLUMN


def split_features_target(df):
    X = df.drop(columns=[TARGET_COLUMN])
    y = df[TARGET_COLUMN]

    return X, y


def split_train_test(X, y):
    return train_test_split(
        X,
        y,
        test_size=0.2,
        random_state=42,
    )