import json
IMP4='''# Importing libraries
import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float
import matplotlib.pyplot as plt
import einops
from sklearn.base import RegressorMixin
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import KFold
'''
IMP5='''# Importing libraries
from collections.abc import Sequence
from typing import TypeVar

import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float, Int, Shaped
from sklearn.base import ClassifierMixin
from sklearn.metrics import accuracy_score
from sklearn.model_selection import StratifiedShuffleSplit, train_test_split
from sklearn.neighbors import KNeighborsClassifier
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
'''
IMP6='''# Importing libraries
import numpy as np
from numpy.typing import NDArray
from jaxtyping import Shaped
from scipy.sparse import csr_matrix
from sklearn.base import ClassifierMixin
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
'''
IMP7='''# Importing libraries
from collections.abc import Sequence
from typing import TypeVar

import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float, Shaped
from sklearn.base import ClassifierMixin
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score
from sklearn.model_selection import StratifiedKFold
from sklearn.tree import DecisionTreeClassifier
'''
S={}
S["u4a"]=IMP4+'''
def make_regressor(alpha: float) -> RegressorMixin:
    """Constructs an L2 regularized regressor with the given alpha.
    Args:
        alpha: The regularization strength.
    Returns:
        An L2 regularized regressor instance from scikit-learn.
    """
    # TODO: Construct and return a L2 regularized regressor from scikit-learn without intercept fitting and random state 42.
    return None
'''
S["u4b"]=IMP4+'''
def fit_regressor(
    regressor: RegressorMixin, X: Float[NDArray, "n d"], y: Float[NDArray, " n"]
) -> None:
    """Fits the regressor to the data.
    Args:
        regressor: The sklearn regressor to fit.
        X: The data matrix.
        y: The target values.
    """
    # TODO: Fit the regressor to the data.


def predict_regressor(
    regressor: RegressorMixin, X: Float[NDArray, "n d"]
) -> Float[NDArray, " n"]:
    """Predicts target values using a fitted regressor.
    Args:
        regressor: The fitted sklearn regressor.
        X: The data matrix.
    Returns:
        The predicted target values.
    """
    # TODO: Use the regressor to predict target values for the data.
    return None
'''
S["u4c"]=IMP4+'''
def kfold_crossval(
    regressor: RegressorMixin,
    X: Float[NDArray, "n d"],
    y: Float[NDArray, " n"],
    k: int = 10,
) -> tuple[float, float]:
    """Evaluates a scikit-learn model using shuffled k-fold cross-validation.
    Args:
        regressor: The sklearn regressor to evaluate.
        X: The design matrix.
        y: The target values.
        k: The number of folds for cross-validation. Defaults to 10.
    Returns:
        The mean validation loss and the mean training loss.
    """
    assert k > 1, "k must be greater than 1."

    shuffled_kfold = None  # TODO: Create a split into k folds using sklearn
    val_losses = np.empty(k)
    train_losses = np.empty(k)

    # Scikit-learn defines the splits by returning indices into the arrays
    for i, (train_idx, val_idx) in enumerate(shuffled_kfold.split(X)):
        X_train, X_val = X[train_idx], X[val_idx]
        y_train, y_val = y[train_idx], y[val_idx]

        # All scikit-learn estimators provide a fit function for training
        fit_regressor(regressor, X_train, y_train)

        y_val_pred = predict_regressor(regressor, X_val)
        y_train_pred = predict_regressor(regressor, X_train)
        val_losses[i] = None  # TODO: Compute the mean squared error using sklearn
        train_losses[i] = None  # TODO: Compute the mean squared error using sklearn

    mean_val_loss = float(np.mean(val_losses))
    mean_train_loss = float(np.mean(train_losses))

    return mean_val_loss, mean_train_loss
'''
S["u4d"]=IMP4+'''
def validation_curve(
    X: Float[NDArray, "n d"], y: Float[NDArray, " n"], alphas: Float[NDArray, " a"]
) -> tuple[Float[NDArray, " a"], Float[NDArray, " a"]]:
    """Samples a validation curve for a linear, L2 regularized model.
    Args:
        X: The input features.
        y: The target values.
        alphas: The regularization strengths to evaluate.
    Returns:
        The mean validation losses and the mean training losses for the regularization strengths.
    """
    # TODO: Compute the train and validation losses using cross validation for each value of alpha
    mean_val_losses = None
    mean_train_losses = None

    return mean_val_losses, mean_train_losses
'''
S["u4e"]=IMP4+'''
def regularization_path(
    X: Float[NDArray, "n d"], y: Float[NDArray, " n"], alphas: Float[NDArray, " a"]
) -> Float[NDArray, "a d"]:
    """Samples a regularization path for a linear, L2 regularized model.
    Args:
        X: The input features.
        y: The target values.
        alphas: The regularization strengths to evaluate.
    Returns:
        The coefficients for each regularization strength.
    """
    # TODO: Compute the coefficients for each value of alpha
    coefficients = None

    return coefficients
'''
S["u4f"]=IMP4+'''
def best_regularization_parameter(
    alphas: Float[NDArray, " a"],
    mean_val_losses: Float[NDArray, " a"],
    mean_train_losses: Float[NDArray, " a"],
) -> tuple[float, float, float]:
    """Finds the best regularization parameter based on the validation loss.
    Args:
        alphas: The regularization parameters.
        mean_val_losses: The mean validation losses of the regularization parameters.
        mean_train_losses: The mean training losses of the regularization parameters.
    Returns:
        The best regularization parameter, its mean validation loss, and its mean training loss.
    """
    # TODO: Find the best regularization parameter based on validation loss
    best_alpha = None
    best_alpha_val_loss = None
    best_alpha_train_loss = None

    return best_alpha, best_alpha_val_loss, best_alpha_train_loss
'''
S["u4g"]='''# Importing libraries
import numpy as np
from sklearn.base import RegressorMixin
from sklearn.linear_model import HuberRegressor, LinearRegression

regressor_dict: dict[str, RegressorMixin] = {
    # TODO: Add a normal linear regression model and a regressor model that is robust to outliers.
}
'''
S["u5a"]=IMP5+'''
def kfold_crossval(
    classifier: ClassifierMixin,
    X: Float[NDArray, "n d"],
    y: Int[NDArray, " n"],
    k: int = 10,
) -> tuple[float, float]:
    """Evaluates a scikit-learn model using stratified shuffled k-fold cross-validation.
    Args:
        classifier: The sklearn classifier to evaluate.
        X: The design matrix.
        y: The class labels.
        k: The number of folds for cross-validation. Defaults to 10.
    Returns:
        The mean validation score and the mean training score.
    """
    assert k > 1, "k must be greater than 1."

    stratified_shuffled_kfold = StratifiedShuffleSplit(
        n_splits=k, train_size=0.9, random_state=42
    )
    val_scores = np.empty(k)
    train_scores = np.empty(k)

    # Scikit-learn defines the splits by returning indices into the arrays
    for i, (train_idx, val_idx) in enumerate(stratified_shuffled_kfold.split(X, y)):
        X_train, X_val = X[train_idx], X[val_idx]
        y_train, y_val = y[train_idx], y[val_idx]

        # All scikit-learn estimators provide a fit function for training
        classifier.fit(X_train, y_train)

        y_val_pred = classifier.predict(X_val)
        y_train_pred = classifier.predict(X_train)
        # TODO: Use a loss from sklearn that is usable with the training data and familiar from the lecture
        val_scores[i] = None
        # TODO: Use a loss from sklearn that is usable with the training data and familiar from the lecture
        train_scores[i] = None

    mean_val_score = float(np.mean(val_scores))
    mean_train_score = float(np.mean(train_scores))

    return mean_val_score, mean_train_score
'''
S["u5b"]=IMP5+'''
def split_data(X, y):
    """Im Notebook steht dieser Schritt direkt im Code:
    # TODO: Split the data into a training and test set using sklearn. Use an appropriate test size
    Returns:
        X_train, X_test, y_train, y_test
    """
    X_train, X_test, y_train, y_test = X, X, y, y
    return X_train, X_test, y_train, y_test
'''
S["u5c"]=IMP5+'''
def make_knn():
    """Im Notebook: # TODO: Create a kNN classifier using sklearn"""
    classifier = None
    return classifier


HYPERPARAM_NAME = "TODO"  # TODO: Use the correct hyperparameter name here
'''
S["u5d"]=IMP5+'''
def make_scaled_knn():
    """Im Notebook: # TODO: Create a classifier using sklearn that scales the data then applies kNN"""
    classifier = None
    return classifier


HYPERPARAM_NAME_SCALED = "TODO"  # TODO: Use the correct hyperparameter name here
'''
S["u6a"]=IMP6+'''
def vectorize_text(
    X_train: Shaped[NDArray, " n"], X_test: Shaped[NDArray, " m"]
) -> tuple[csr_matrix, csr_matrix]:
    """Vectorizes a training and a test set via term frequency - inverse document frequency (TF-IDF).
    Args:
        X_train: The training texts.
        X_test: The test texts.
    Returns:
        The vectorized training and test sets.
    """
    # TODO: Vectorize the text data via TF-IDF from sklearn.
    V_train = None
    V_test = None

    return V_train, V_test
'''
S["u6b"]=IMP6+'''
def fit_classifier_and_predict(
    V_train: csr_matrix, y_train: Shaped[NDArray, " n"], V_test: csr_matrix
) -> tuple[ClassifierMixin, Shaped[NDArray, " m"]]:
    """Fits a Naive Bayes classifier on vectorized training data and predicts the labels of vectorized test data.
    Args:
        V_train: The vectorized training data.
        y_train: The training labels.
        V_test: The vectorized test data.
    Returns:
        The fitted classifier and the predicted labels.
    """
    # TODO: Train a Naive Bayes classifier from sklearn and predict the labels of the test set.
    classifier = None

    y_pred = None

    return classifier, y_pred
'''
S["u6c"]='''import numpy as np
from numpy.typing import NDArray
from jaxtyping import Shaped


def calculate_confusion_matrix(
    y_true: Shaped[NDArray, " n"],
    y_pred: Shaped[NDArray, " n"],
    pos_label: int | str = 1,
    neg_label: int | str = 0,
) -> tuple[int, int, int, int]:
    """Calculates the confusion matrix between the true and the predicted labels using only numpy.
    Args:
        y_true: The true labels.
        y_pred: The predicted labels.
        pos_label: The label of the positive class. Defaults to 1.
        neg_label: The label of the negative class. Defaults to 0.
    Returns:
        The true positive, false positive, false negative, and true negative counts.
    """
    # TODO: Implement the confusion matrix calculation using only numpy.
    true_pos = None
    false_pos = None
    false_neg = None
    true_neg = None

    return true_pos, false_pos, false_neg, true_neg
'''
S["u6d"]='''def accuracy_score(
    true_pos: int, false_pos: int, false_neg: int, true_neg: int
) -> float:
    """Calculates the accuracy score without using external libraries."""
    # TODO: Implement the accuracy score calculation without using external libraries.
    return None


def precision_score(
    true_pos: int, false_pos: int, false_neg: int, true_neg: int
) -> float:
    """Calculates the precision score without using external libraries."""
    # TODO: Implement the precision score calculation without using external libraries.
    return None


def recall_score(true_pos: int, false_pos: int, false_neg: int, true_neg: int) -> float:
    """Calculates the recall score without using external libraries."""
    # TODO: Implement the recall score calculation without using external libraries.
    return None


def f1_score(true_pos: int, false_pos: int, false_neg: int, true_neg: int) -> float:
    """Calculates the F1 score without using external libraries."""
    # TODO: Implement the F1 score calculation without using external libraries.
    return None
'''
S["u7a"]=IMP7+'''
def make_small_tree():
    """Im Notebook: # TODO: Construct a small decision tree classifier that can be visualized easily."""
    clf_tree = None
    return clf_tree
'''
S["u7b"]=IMP7+'''
def make_dt():
    """Im Notebook: # TODO: Construct a decision tree classifier."""
    clf_dt = None
    return clf_dt


def make_rf():
    """Im Notebook: # TODO: Construct a random forest classifier."""
    clf_rf = None
    return clf_rf


# TODO: Choose the hyperparameter to tune that controls the depth of the tree.
HYPERPARAM_NAME = None
'''
S["u7c"]=IMP7+'''
def nth_largest_features(
    classifier: ClassifierMixin, feature_names: list[str], n: int = 10
) -> tuple[Shaped[NDArray, " n"], Float[NDArray, " n"]]:
    """Finds the n most important features of a random forest classifier based on the gini importance.
    Args:
        classifier: The trained classifier.
        feature_names: The names of the features.
        n: The number of top features to return. Defaults to 10.
    Returns:
        The names and importances of the top n features from most to least important.
    """
    # TODO: Find the n most important features and their importances in a random forest classifier based on the gini importance from most to least important.
    nth_largest_feature_names = None
    nth_largest_feature_importances = None

    return nth_largest_feature_names, nth_largest_feature_importances
'''
G={}
G["u5"]=IMP5+'''
T = TypeVar("T")  # Any type


def find_best_classifier_hyperparam(
    X: Float[NDArray, "n d"],
    y: Int[NDArray, " n"],
    classifier: ClassifierMixin,
    hyperparam_name: str,
    hyperparam_values: Sequence[T],
) -> tuple[ClassifierMixin, T]:
    """Finds the best hyperparameter for a classifier using cross-validation (aus dem Notebook, schon fertig)."""
    mean_val_scores = np.empty(len(hyperparam_values))
    mean_train_scores = np.empty(len(hyperparam_values))

    for i, value in enumerate(hyperparam_values):
        classifier.set_params(**{hyperparam_name: value})

        mean_val_scores[i], mean_train_scores[i] = kfold_crossval(
            classifier=classifier, X=X, y=y
        )

    idx = int(np.argmax(mean_val_scores))
    best_hyperparam = hyperparam_values[idx]

    classifier.set_params(**{hyperparam_name: best_hyperparam})
    classifier.fit(X, y)

    return classifier, best_hyperparam
'''
G["u7"]=IMP7+'''
def kfold_crossval(
    classifier: ClassifierMixin,
    X: Float[NDArray, "n d"],
    y: Shaped[NDArray, " n"],
    k: int = 10,
) -> tuple[float, float]:
    """Aus dem Notebook, schon fertig."""
    assert k > 1, "k must be greater than 1."

    stratified_shuffled_kfold = StratifiedKFold(
        n_splits=k, shuffle=True, random_state=42
    )
    val_scores = np.empty(k)
    train_scores = np.empty(k)

    for i, (train_idx, val_idx) in enumerate(stratified_shuffled_kfold.split(X, y)):
        X_train, X_val = X[train_idx], X[val_idx]
        y_train, y_val = y[train_idx], y[val_idx]
        classifier.fit(X_train, y_train)
        y_val_pred = classifier.predict(X_val)
        y_train_pred = classifier.predict(X_train)
        val_scores[i] = accuracy_score(y_val, y_val_pred)
        train_scores[i] = accuracy_score(y_train, y_train_pred)

    return float(np.mean(val_scores)), float(np.mean(train_scores))


T = TypeVar("T")  # Any type


def test_classifer_hyperparams(
    X: Float[NDArray, "n d"],
    y: Shaped[NDArray, " n"],
    classifier: ClassifierMixin,
    hyperparam_name: str,
    hyperparam_values: Sequence[T],
) -> tuple[Float[NDArray, " v"], Float[NDArray, " v"]]:
    """Aus dem Notebook, schon fertig (5-fache Kreuzvalidierung)."""
    mean_val_scores = np.empty(len(hyperparam_values))
    mean_train_scores = np.empty(len(hyperparam_values))

    for i, value in enumerate(hyperparam_values):
        classifier.set_params(**{hyperparam_name: value})
        mean_val_scores[i], mean_train_scores[i] = kfold_crossval(
            classifier=classifier, X=X, y=y, k=5
        )

    return mean_val_scores, mean_train_scores
'''
R={
"u4a":"from sklearn.linear_model import Ridge\ndef make_regressor(alpha):\n    return Ridge(alpha=alpha, fit_intercept=False, random_state=42)\n",
"u4b":"def fit_regressor(r,X,y):\n    r.fit(X,y)\ndef predict_regressor(r,X):\n    return r.predict(X)\n",
"u4c":"import numpy as np\nfrom sklearn.model_selection import KFold\nfrom sklearn.metrics import mean_squared_error\ndef kfold_crossval(regressor,X,y,k=10):\n    kf=KFold(n_splits=k,shuffle=True,random_state=42)\n    v=[];t=[]\n    for tr,va in kf.split(X):\n        fit_regressor(regressor,X[tr],y[tr])\n        v.append(mean_squared_error(y[va],predict_regressor(regressor,X[va])));t.append(mean_squared_error(y[tr],predict_regressor(regressor,X[tr])))\n    return float(np.mean(v)),float(np.mean(t))\n",
"u4d":"import numpy as np\ndef validation_curve(X,y,alphas):\n    r=[kfold_crossval(make_regressor(a),X,y) for a in alphas]\n    return np.array([a for a,b in r]),np.array([b for a,b in r])\n",
"u4e":"import numpy as np\ndef regularization_path(X,y,alphas):\n    C=[]\n    for a in alphas:\n        m=make_regressor(a);fit_regressor(m,X,y);C.append(m.coef_)\n    return np.array(C)\n",
"u4f":"import numpy as np\ndef best_regularization_parameter(alphas,v,t):\n    i=int(np.argmin(v))\n    return float(alphas[i]),float(v[i]),float(t[i])\n",
"u4g":"from sklearn.linear_model import HuberRegressor, LinearRegression\nregressor_dict={'Linear':LinearRegression(),'Huber':HuberRegressor()}\n",
"u5a":S["u5a"].replace("val_scores[i] = None","val_scores[i] = accuracy_score(y_val, y_val_pred)").replace("train_scores[i] = None","train_scores[i] = accuracy_score(y_train, y_train_pred)"),
"u5b":"from sklearn.model_selection import train_test_split\ndef split_data(X,y):\n    return train_test_split(X,y,test_size=0.25,random_state=42,stratify=y)\n",
"u5c":"from sklearn.neighbors import KNeighborsClassifier\ndef make_knn():\n    return KNeighborsClassifier()\nHYPERPARAM_NAME='n_neighbors'\n",
"u5d":"from sklearn.pipeline import Pipeline\nfrom sklearn.preprocessing import StandardScaler\nfrom sklearn.neighbors import KNeighborsClassifier\ndef make_scaled_knn():\n    return Pipeline([('scaler',StandardScaler()),('knn',KNeighborsClassifier())])\nHYPERPARAM_NAME_SCALED='knn__n_neighbors'\n",
"u6a":"from sklearn.feature_extraction.text import TfidfVectorizer\ndef vectorize_text(a,b):\n    v=TfidfVectorizer();return v.fit_transform(a),v.transform(b)\n",
"u6b":"from sklearn.naive_bayes import MultinomialNB\ndef fit_classifier_and_predict(V,y,W):\n    c=MultinomialNB().fit(V,y);return c,c.predict(W)\n",
"u6c":"import numpy as np\ndef calculate_confusion_matrix(t,p,pos_label=1,neg_label=0):\n    t=np.asarray(t);p=np.asarray(p)\n    return int(np.sum((t==pos_label)&(p==pos_label))),int(np.sum((t==neg_label)&(p==pos_label))),int(np.sum((t==pos_label)&(p==neg_label))),int(np.sum((t==neg_label)&(p==neg_label)))\n",
"u6d":"def accuracy_score(tp,fp,fn,tn):\n    return (tp+tn)/(tp+fp+fn+tn)\ndef precision_score(tp,fp,fn,tn):\n    return tp/(tp+fp)\ndef recall_score(tp,fp,fn,tn):\n    return tp/(tp+fn)\ndef f1_score(tp,fp,fn,tn):\n    p=precision_score(tp,fp,fn,tn);r=recall_score(tp,fp,fn,tn);return 2*p*r/(p+r)\n",
"u7a":"from sklearn.tree import DecisionTreeClassifier\ndef make_small_tree():\n    return DecisionTreeClassifier(max_depth=2,random_state=42)\n",
"u7b":"from sklearn.tree import DecisionTreeClassifier\nfrom sklearn.ensemble import RandomForestClassifier\ndef make_dt():\n    return DecisionTreeClassifier(random_state=42)\ndef make_rf():\n    return RandomForestClassifier(n_estimators=30,random_state=42)\nHYPERPARAM_NAME='max_depth'\n",
"u7c":"import numpy as np\ndef nth_largest_features(c,names,n=10):\n    i=np.argsort(c.feature_importances_)[::-1][:n]\n    return np.array(names)[i],c.feature_importances_[i]\n",
}
json.dump(S,open("stubs2.json","w"));json.dump(G,open("given2.json","w"));json.dump(R,open("sol2.json","w"))
