# MLPredictionTrueProbability

Probabilità reali calcolate dal modello LSTM

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**home_win** | **float** | Probabilità vittoria casa | 
**draw** | **float** | Probabilità pareggio | 
**away_win** | **float** | Probabilità vittoria trasferta | 

## Example

```python
from arbiboard_sdk.models.ml_prediction_true_probability import MLPredictionTrueProbability

# TODO update the JSON string below
json = "{}"
# create an instance of MLPredictionTrueProbability from a JSON string
ml_prediction_true_probability_instance = MLPredictionTrueProbability.from_json(json)
# print the JSON string representation of the object
print(MLPredictionTrueProbability.to_json())

# convert the object into a dict
ml_prediction_true_probability_dict = ml_prediction_true_probability_instance.to_dict()
# create an instance of MLPredictionTrueProbability from a dict
ml_prediction_true_probability_from_dict = MLPredictionTrueProbability.from_dict(ml_prediction_true_probability_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


