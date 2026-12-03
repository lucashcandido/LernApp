import json
S={}
S["u2a"]='''import numpy as np

def zentrieren(v):
    """Gibt v minus seinen Mittelwert zurück.
    Beispiel: zentrieren(np.array([1., 2., 3.])) -> array([-1., 0., 1.])
    """
    # TODO: Mittelwert abziehen
    return None
'''
S["u2b"]='''import numpy as np

def steigung(x, y):
    """Berechnet w = Σ(x−x̄)(y−ȳ) / Σ(x−x̄)².
    Tipp: zentrieren() aus der letzten Aufgabe steht dir zur Verfügung.
    """
    # TODO
    return None
'''
S["u2c"]='''# Importing libraries
import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float
import matplotlib.pyplot as plt
import einops

# Least-Squares Regression
def regression(
    x: Float[NDArray, " n"], y: Float[NDArray, " n"]
) -> Float[NDArray, " 2"]:
    """Calculates the linear least-squares regression coefficients.
    Args:
        x: The input data.
        y: The output data.
    Returns:
        The linear regression coefficients (slope first, then bias).
    """
    # TODO: Implement least-squares regression
    w = None

    return w
'''
S["u3a"]='''import numpy as np

def design_matrix(X, n):
    """Designmatrix für ein Polynom vom Grad n.
    Zeile i ist (x_i^n, x_i^(n-1), ..., x_i, 1) – höchster Exponent zuerst.
    """
    # TODO
    return None
'''
S["u3b"]='''# Importing libraries
import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float
import matplotlib.pyplot as plt
import einops

def polynomial_regression(
    X: Float[NDArray, " n"], y: Float[NDArray, " n"], n: int
) -> Float[NDArray, " d"]:
    """Calculates the polynomial regression weights of degree n using least squares.
    The weights are ordered from the highest exponent to the lowest exponent.
    Args:
        X: The input features.
        y: The target values.
        n: The degree of the polynomial.
    Returns:
        The n + 1 weights of the polynomial regression model.
    """
    # TODO: Implement Polynomial Regression
    w = None

    return w
'''
S["u3c"]='''import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float

def mse_loss(y: Float[NDArray, " n"], y_hat: Float[NDArray, " n"]) -> float:
    """Calculates the mean squared error of a regression.
    Args:
        y: The true target values.
        y_hat: The predicted target values.
    Returns:
        The mean squared error loss.
    """
    # TODO: Implement MSE Loss
    return None
'''
S["u3d"]='''import numpy as np

def poly_predict(w, x):
    """Wertet das Polynom mit Gewichten w (höchster Exponent zuerst) an den Stellen x aus.
    Das ist das '# TODO: Compute the predicted values for the plotting range'
    aus plot() im Notebook: y_plot = poly_predict(w, x_plot)
    """
    # TODO
    return None
'''
S["u3e"]='''import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float

def kfold_crossval(
    X: Float[NDArray, " n"], y: Float[NDArray, " n"], n: int, k: int = 10
) -> tuple[float, float]:
    """Performs k-fold cross-validation for polynomial regression without shuffling.
    Args:
        X: The input features.
        y: The target values.
        n: The degree of the polynomial.
        k: The number of folds for cross-validation. Defaults to 10.
    Returns:
        The mean training loss and the mean validation loss across all folds.
    """
    assert k > 1, "k must be greater than 1."

    # TODO: Implement k-fold cross-validation
    mean_train_loss = None
    mean_val_loss = None

    return mean_train_loss, mean_val_loss
'''
S["u3f"]='''import numpy as np
from numpy.typing import NDArray
from jaxtyping import Float

def find_best_poly_model(
    X: Float[NDArray, " n"], y: Float[NDArray, " n"], n: int = 9
) -> tuple[int, tuple[float, float]]:
    """Finds the best polynomial regression model using k-fold cross-validation.
    Args:
        X: The input features.
        y: The target values.
        n: The maximum degree of the polynomial. Defaults to 9.
    Returns:
        The best polynomial degree and its corresponding training and validation losses.
    """
    losses_per_degree = {}

    # TODO: Implement model selection with k-fold cross-validation
    best_deg = None

    return best_deg, losses_per_degree[best_deg]
'''
json.dump(S,open("stubs.json","w"))
