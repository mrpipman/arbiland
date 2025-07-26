# MLPrediction


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**prediction_id** | **str** | ID univoco della predizione | 
**true_probability** | [**MLPredictionTrueProbability**](MLPredictionTrueProbability.md) |  | 
**value_classification** | [**MLPredictionValueClassification**](MLPredictionValueClassification.md) |  | 
**anomaly_score** | **float** | Score anomalia dal modello Isolation Forest | 

## Example

```python
from arbiboard_sdk.models.ml_prediction import MLPrediction

# TODO update the JSON string below
json = "{}"
# create an instance of MLPrediction from a JSON string
ml_prediction_instance = MLPrediction.from_json(json)
# print the JSON string representation of the object
print(MLPrediction.to_json())

# convert the object into a dict
ml_prediction_dict = ml_prediction_instance.to_dict()
# create an instance of MLPrediction from a dict
ml_prediction_from_dict = MLPrediction.from_dict(ml_prediction_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


